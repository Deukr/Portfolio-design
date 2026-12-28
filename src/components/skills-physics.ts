import { Bodies, Body, Composite, Engine } from "matter-js";

/*
  Moves the skill capsules of SkillsFolder. It writes straight to the DOM, so that
  React does not re-render on every frame. All numbers here are motion geometry.
*/

const STEP = 1000 / 60;
const OPEN_SCALE = 0.75; // the same value is in SkillsFolder.module.css
const MAX_SPEED = 18;
const FIRST_LAUNCH = 14; // steps: the flap opens first
const LAUNCH_EVERY = 5;
const WALL = 200;
const FOLDER_CATEGORY = 0x0002;
const CAPSULE_CATEGORY = 0x0004;

/** Capsules that peek out of the closed folder: offset from its center and top, and tilt. */
const PEEKS = [
  { x: -0.23, y: -14, angle: -0.14 },
  { x: 0.23, y: -18, angle: 0.12 },
  { x: -0.01, y: -1, angle: 0.03 },
  { x: 0.28, y: 3, angle: -0.06 },
  { x: -0.28, y: 5, angle: 0.08 },
];

interface Capsule {
  element: HTMLElement;
  width: number;
  height: number;
  body: Body | null;
  age: number;
}

interface Drag {
  capsule: Capsule;
  pointerId: number;
  offset: { x: number; y: number };
  target: { x: number; y: number };
  start: { x: number; y: number };
  moved: boolean;
}

interface Options {
  /** The area the capsules stay in. */
  root: HTMLElement;
  /** The folder front, placed as in the closed state. */
  folder: HTMLElement;
  capsules: HTMLElement[];
  onDraggingChange: (dragging: boolean) => void;
}

export interface SkillsWorld {
  setOpen(open: boolean): void;
  setRunning(running: boolean): void;
  setReducedMotion(reduced: boolean): void;
  destroy(): void;
}

const limit = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(Math.max(min, max), value));

export function createSkillsWorld({
  root,
  folder,
  capsules: elements,
  onDraggingChange,
}: Options): SkillsWorld {
  const engine = Engine.create();
  const capsules: Capsule[] = elements.map((element) => ({
    element,
    width: 0,
    height: 0,
    body: null,
    age: 0,
  }));

  let width = 0;
  let height = 0;
  let closed = { x: 0, y: 0, width: 0, height: 0 };
  let opened = { x: 0, y: 0, width: 0, height: 0 };
  let open = false;
  let running = false;
  let reduced = false;
  let frame = 0;
  let last = 0;
  let spare = 0;
  let steps = 0;
  let launched = 0;
  let drag: Drag | null = null;
  let suppressClick = false;

  function place(capsule: Capsule, x: number, y: number, angle: number, scale = 1) {
    capsule.element.style.transform = `translate(${x - capsule.width / 2}px, ${
      y - capsule.height / 2
    }px) rotate(${angle}rad) scale(${scale})`;
  }

  function measure() {
    width = root.clientWidth;
    height = root.clientHeight;
    closed = {
      x: folder.offsetLeft - folder.offsetWidth / 2, // left: 50% + translateX(-50%)
      y: folder.offsetTop,
      width: folder.offsetWidth,
      height: folder.offsetHeight,
    };
    const drop = height - (closed.y + closed.height);
    root.style.setProperty("--drop", `${drop}px`);
    const openWidth = closed.width * OPEN_SCALE;
    const openHeight = closed.height * OPEN_SCALE;
    opened = {
      x: (width - openWidth) / 2,
      y: height - openHeight,
      width: openWidth,
      height: openHeight,
    };
    for (const capsule of capsules) {
      capsule.element.style.maxWidth = `${width}px`;
      capsule.width = capsule.element.offsetWidth;
      capsule.height = capsule.element.offsetHeight;
    }
  }

  /** Where a capsule rests while the folder is closed. */
  function store(animate: boolean) {
    const centerX = closed.x + closed.width / 2;
    capsules.forEach((capsule, index) => {
      const peek = PEEKS[index];
      const { style } = capsule.element;
      style.transition =
        animate && !reduced
          ? `transform 0.45s ease-in ${index * 35}ms, opacity 0.2s ease-in ${index * 35 + 300}ms`
          : "none";
      const scale = Math.min(1, (closed.width * 0.55) / capsule.width);
      if (peek) {
        style.opacity = "1";
        place(capsule, centerX + peek.x * closed.width, closed.y + peek.y, peek.angle, scale);
      } else {
        style.opacity = "0";
        place(capsule, centerX, closed.y + closed.height / 2, 0, scale);
      }
    });
  }

  /** Reduced motion: the open capsules stand in centered rows, without physics. */
  function lineUp() {
    const gap = 4;
    const rows: Capsule[][] = [[]];
    let used = -gap;
    for (const capsule of capsules) {
      if (used + gap + capsule.width > width && rows[rows.length - 1].length) {
        rows.push([]);
        used = -gap;
      }
      rows[rows.length - 1].push(capsule);
      used += gap + capsule.width;
    }
    let top = 0;
    for (const row of rows) {
      const rowWidth = row.reduce((sum, item) => sum + item.width + gap, -gap);
      const rowHeight = Math.max(...row.map((item) => item.height));
      let left = (width - rowWidth) / 2;
      for (const capsule of row) {
        capsule.element.style.transition = "none";
        capsule.element.style.opacity = "1";
        place(capsule, left + capsule.width / 2, top + rowHeight / 2, 0);
        left += capsule.width + gap;
      }
      top += rowHeight + gap;
    }
  }

  function buildBounds() {
    Composite.clear(engine.world, false);
    const fixed = { isStatic: true };
    Composite.add(engine.world, [
      Bodies.rectangle(width / 2, height + WALL / 2, width + WALL * 2, WALL, fixed),
      Bodies.rectangle(width / 2, -WALL / 2, width + WALL * 2, WALL, fixed),
      Bodies.rectangle(-WALL / 2, height / 2, WALL, height + WALL * 2, fixed),
      Bodies.rectangle(width + WALL / 2, height / 2, WALL, height + WALL * 2, fixed),
      Bodies.rectangle(
        opened.x + opened.width / 2,
        opened.y + opened.height / 2,
        opened.width,
        opened.height,
        { isStatic: true, collisionFilter: { category: FOLDER_CATEGORY } },
      ),
    ]);
  }

  function createBody(capsule: Capsule, x: number, y: number, clearOfFolder: boolean) {
    const body = Bodies.rectangle(x, y, capsule.width, capsule.height, {
      chamfer: { radius: capsule.height / 2 - 1 },
      restitution: 0.35,
      friction: 0.3,
      frictionAir: 0.02,
      collisionFilter: {
        category: CAPSULE_CATEGORY,
        mask: clearOfFolder ? 0xffffffff : 0xffffffff ^ FOLDER_CATEGORY,
      },
    });
    capsule.body = body;
    Composite.add(engine.world, body);
    return body;
  }

  function launch(index: number) {
    const capsule = capsules[index];
    const side = index % 2 ? 1 : -1;
    const x = limit(width / 2 + side * 8, capsule.width / 2, width - capsule.width / 2);
    const y = opened.y - capsule.height / 2;
    const body = createBody(capsule, x, y, false);
    const spread = Math.min(12, width / 70);
    Body.setVelocity(body, {
      x: side * spread * (0.25 + ((index * 7) % 12) / 14),
      y: -Math.min(12, Math.sqrt(height) * 0.55) + (index % 3),
    });
    Body.setAngle(body, side * 0.12);
    capsule.age = 0;
    capsule.element.style.transition = "opacity 0.15s";
    capsule.element.style.opacity = "1";
  }

  /** Keeps a body inside the area, even after a fast throw. */
  function contain(body: Body) {
    const { min, max } = body.bounds;
    const x = min.x < 0 ? -min.x : max.x > width ? width - max.x : 0;
    const y = min.y < 0 ? -min.y : max.y > height ? height - max.y : 0;
    if (x || y) Body.translate(body, { x, y });
  }

  /** On narrow screens the pile can block the way out: the capsule then lands on top of it. */
  function dropFromAbove(capsule: Capsule, body: Body) {
    const others = capsules.flatMap((item) => (item.body && item.body !== body ? [item.body] : []));
    const top = Math.min(opened.y, ...others.map((item) => item.bounds.min.y));
    Body.setPosition(body, {
      x: width / 2,
      y: Math.max(capsule.height / 2, top - capsule.height),
    });
    Body.setVelocity(body, { x: 0, y: 0 });
    body.collisionFilter.mask = 0xffffffff;
    capsule.age = 0;
  }

  function update() {
    steps += 1;
    if (launched < capsules.length && steps >= FIRST_LAUNCH + launched * LAUNCH_EVERY) {
      launch(launched);
      launched += 1;
    }

    if (drag?.capsule.body) {
      const body = drag.capsule.body;
      Body.setVelocity(body, {
        x: limit((drag.target.x - drag.offset.x - body.position.x) * 0.3, -MAX_SPEED, MAX_SPEED),
        y: limit((drag.target.y - drag.offset.y - body.position.y) * 0.3, -MAX_SPEED, MAX_SPEED),
      });
    }

    for (const { body } of capsules) {
      if (!body) continue;
      // Pulls the capsules toward horizontal, so the texts stay readable.
      Body.setAngularVelocity(body, body.angularVelocity * 0.9 - body.angle * 0.012);
      const speed = Math.hypot(body.velocity.x, body.velocity.y);
      if (speed > MAX_SPEED) {
        Body.setVelocity(body, {
          x: (body.velocity.x / speed) * MAX_SPEED,
          y: (body.velocity.y / speed) * MAX_SPEED,
        });
      }
    }

    Engine.update(engine, STEP);

    for (const capsule of capsules) {
      const { body } = capsule;
      if (!body) continue;
      capsule.age += 1;
      // A new capsule starts inside the folder; it collides with it once it is outside.
      if (body.collisionFilter.mask !== 0xffffffff) {
        if (body.bounds.max.y < opened.y) body.collisionFilter.mask = 0xffffffff;
        else if (capsule.age > 45) dropFromAbove(capsule, body);
      }
      contain(body);
    }
  }

  function render() {
    for (const capsule of capsules) {
      const { body } = capsule;
      if (!body) continue;
      const scale = Math.min(1, 0.7 + capsule.age / 40);
      place(capsule, body.position.x, body.position.y, body.angle, scale);
    }
  }

  function tick(now: number) {
    spare = Math.min(spare + now - last, STEP * 4);
    last = now;
    while (spare >= STEP) {
      update();
      spare -= STEP;
    }
    render();
    frame = requestAnimationFrame(tick);
  }

  function syncLoop() {
    const active = open && running && !reduced;
    if (active && !frame) {
      last = performance.now();
      spare = STEP;
      frame = requestAnimationFrame(tick);
    } else if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function endDrag() {
    if (!drag) return;
    suppressClick = drag.moved;
    delete drag.capsule.element.dataset.dragging;
    drag = null;
    onDraggingChange(false);
  }

  function reset(animate: boolean) {
    endDrag();
    for (const capsule of capsules) capsule.body = null;
    Composite.clear(engine.world, false);
    steps = 0;
    launched = 0;
    if (!open) {
      store(animate);
    } else if (reduced) {
      lineUp();
    } else {
      buildBounds();
      for (const { element } of capsules) {
        element.style.transition = "opacity 0.15s";
        element.style.opacity = "0";
      }
    }
    syncLoop();
  }

  /** Impulse for the click and arrow key alternatives to dragging. */
  function push(capsule: Capsule, x: number, y: number) {
    if (capsule.body) Body.setVelocity(capsule.body, { x, y });
  }

  const point = (event: PointerEvent) => {
    const rect = root.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const listeners = capsules.map((capsule) => {
    const { element } = capsule;

    const down = (event: PointerEvent) => {
      suppressClick = false;
      if (!capsule.body || drag || event.button !== 0) return;
      element.setPointerCapture(event.pointerId);
      const start = point(event);
      drag = {
        capsule,
        pointerId: event.pointerId,
        offset: { x: start.x - capsule.body.position.x, y: start.y - capsule.body.position.y },
        target: start,
        start,
        moved: false,
      };
      element.dataset.dragging = "";
      onDraggingChange(true);
    };
    const move = (event: PointerEvent) => {
      if (drag?.pointerId !== event.pointerId) return;
      const next = point(event);
      drag.moved ||= Math.hypot(next.x - drag.start.x, next.y - drag.start.y) > 6;
      drag.target = { x: limit(next.x, 0, width), y: limit(next.y, 0, height) };
    };
    const up = (event: PointerEvent) => {
      if (drag?.pointerId === event.pointerId) endDrag();
    };
    const click = () => {
      if (suppressClick) suppressClick = false;
      else push(capsule, Math.random() * 6 - 3, -9);
    };
    const key = (event: KeyboardEvent) => {
      const moves: Record<string, [number, number]> = {
        ArrowLeft: [-9, -3],
        ArrowRight: [9, -3],
        ArrowUp: [0, -11],
        ArrowDown: [0, 8],
      };
      const next = moves[event.key];
      if (!next || !capsule.body) return;
      event.preventDefault();
      push(capsule, ...next);
    };

    const all = {
      pointerdown: down,
      pointermove: move,
      pointerup: up,
      pointercancel: up,
      lostpointercapture: up,
      click,
      keydown: key,
    } as unknown as Record<string, EventListener>;
    for (const [type, listener] of Object.entries(all)) element.addEventListener(type, listener);
    return () => {
      for (const [type, listener] of Object.entries(all))
        element.removeEventListener(type, listener);
    };
  });

  function resize() {
    const before = `${width}x${height}:${capsules.map((c) => `${c.width},${c.height}`)}`;
    measure();
    if (before !== `${width}x${height}:${capsules.map((c) => `${c.width},${c.height}`)}`) {
      reset(false);
    }
  }

  measure();
  store(false);
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  // The capsule sizes depend on the web font.
  let alive = true;
  document.fonts.ready.then(() => alive && resize());

  return {
    setOpen(next) {
      if (next === open) return;
      open = next;
      measure();
      reset(true);
    },
    setRunning(next) {
      running = next;
      syncLoop();
    },
    setReducedMotion(next) {
      if (next === reduced) return;
      reduced = next;
      reset(false);
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      endDrag();
      listeners.forEach((remove) => remove());
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    },
  };
}
