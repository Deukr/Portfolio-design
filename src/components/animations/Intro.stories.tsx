import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Intro } from "./Intro";
import { IntroWords } from "./IntroWords";

interface DemoProps {
  /** Heading that rises word by word. */
  title: string;
  /** Change it to play the intro again. */
  run: number;
}

function Demo({ title, run }: DemoProps) {
  return (
    <Intro key={`${run}-${title}`}>
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div>
          <p data-intro-item="fade" className="text-caption font-bold text-accent">
            fade
          </p>
          <h2 className="my-4 font-display text-stat font-black">
            <IntroWords text={title} />
          </h2>
          <p data-intro-item="rise" className="text-body text-muted">
            rise: a paragraph, a button or a whole block.
          </p>
        </div>
        <div data-intro-item="reveal" className="aspect-cover rounded-card bg-accent-soft" />
      </div>
    </Intro>
  );
}

const meta = {
  title: "Components/Intro",
  component: Demo,
  argTypes: {
    title: { control: "text" },
    run: { control: { type: "number", min: 1 } },
  },
  args: {
    title: "The first screen appears",
    run: 1,
  },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
