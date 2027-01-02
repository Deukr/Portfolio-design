import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Reveal } from "./Reveal";
import { RevealWords } from "./RevealWords";

interface DemoProps {
  /** Heading that appears word by word. */
  title: string;
  /** Number of cards that appear one after another. */
  cards: number;
}

function Demo({ title, cards }: DemoProps) {
  return (
    <Reveal key={`${title}-${cards}`}>
      <p className="text-body text-muted">Scroll down to see the blocks appear.</p>
      {/* Pushes the blocks below the first screen. */}
      <div className="h-screen" />
      <h2 data-reveal="title" className="mb-4 font-display text-stat font-black">
        <RevealWords text={title} />
      </h2>
      <p data-reveal="rise" className="mb-6 max-w-reading text-body text-muted">
        rise: a block of text.
      </p>
      <ul className="mb-6 grid gap-4 md:grid-cols-3">
        {Array.from({ length: cards }, (_, index) => (
          <li key={index} data-reveal="item" className="rounded-card border border-line bg-surface p-6">
            item
          </li>
        ))}
      </ul>
      <div data-reveal="fade" className="aspect-illustration rounded-card bg-accent-soft" />
      <div className="h-screen" />
    </Reveal>
  );
}

const meta = {
  title: "Components/Reveal",
  component: Demo,
  argTypes: {
    title: { control: "text" },
    cards: { control: { type: "number", min: 1, max: 9 } },
  },
  args: {
    title: "Blocks appear on scroll",
    cards: 3,
  },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
