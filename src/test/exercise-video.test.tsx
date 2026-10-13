import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ExerciseVideo from "@/components/ExerciseVideo";

afterEach(cleanup);

const props = {
  exerciseTitle: "Heel slides",
  videoId: "abcdefghijk",
  videoTitle: "Gentle core demonstration",
  channel: "Example physiotherapist",
  startSeconds: 25,
};

describe("ExerciseVideo", () => {
  it("renders a privacy-enhanced player and matching external source", () => {
    render(<ExerciseVideo {...props} />);
    const player = screen.getByTitle("Heel slides — video demonstration");
    expect(player).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/abcdefghijk?start=25&rel=0&playsinline=1");
    expect(player).toHaveAttribute("allowFullScreen");
    expect(screen.getByRole("link", { name: "Watch Heel slides on YouTube" })).toHaveAttribute("href", "https://www.youtube.com/watch?v=abcdefghijk&t=25s");
    expect(screen.getByText("Example physiotherapist")).toBeInTheDocument();
  });

  it("does not embed missing or invalid video IDs", () => {
    const { container, rerender } = render(<ExerciseVideo {...props} videoId={null} />);
    expect(container.querySelector("iframe")).toBeNull();
    rerender(<ExerciseVideo {...props} videoId="https://untrusted.example" />);
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("clamps the start offset and falls back to the exercise title", () => {
    render(<ExerciseVideo {...props} startSeconds={-8} videoTitle={null} channel={null} />);
    expect(screen.getByTitle("Heel slides — video demonstration")).toHaveAttribute("src", expect.stringContaining("start=0"));
    expect(screen.getByText("Heel slides")).toBeInTheDocument();
  });
});