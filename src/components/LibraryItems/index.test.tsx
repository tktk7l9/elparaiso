import { beforeAll, describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { LIBRARY_PHOTOS } from "src/lib/library";
import { LibraryItems } from "./index";

// jsdom has no modal dialogs.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});

const openPhoto = (index: number) => {
  render(<LibraryItems />);
  fireEvent.click(screen.getByRole("button", { name: LIBRARY_PHOTOS[index].alt }));
  return within(screen.getByRole("dialog", { name: "写真の拡大表示" }));
};

describe("LibraryItems", () => {
  it("shows every photo with its description", () => {
    render(<LibraryItems />);
    expect(screen.getAllByRole("img").map((img) => img.getAttribute("alt"))).toEqual(
      LIBRARY_PHOTOS.map(({ alt }) => alt),
    );
    expect(screen.getByRole("article").querySelectorAll("figure")).toHaveLength(13);
  });

  it("loads only the first photo eagerly", () => {
    render(<LibraryItems />);
    const [first, ...rest] = screen.getAllByRole("img");
    expect(first).toHaveAttribute("loading", "eager");
    for (const img of rest) expect(img).toHaveAttribute("loading", "lazy");
  });

  it("enlarges the photo that was pressed", () => {
    const viewer = openPhoto(4);
    expect(viewer.getByRole("img")).toHaveAccessibleName(LIBRARY_PHOTOS[4].alt);
    expect(viewer.getByText("5 / 13")).toBeInTheDocument();
  });

  it("moves between photos with the buttons and the arrow keys", () => {
    const viewer = openPhoto(0);
    fireEvent.click(viewer.getByRole("button", { name: "前へ" }));
    expect(viewer.getByText("13 / 13")).toBeInTheDocument();
    fireEvent.click(viewer.getByRole("button", { name: "次へ" }));
    fireEvent.keyDown(viewer.getByRole("img"), { key: "ArrowRight" });
    expect(viewer.getByText("2 / 13")).toBeInTheDocument();
    fireEvent.keyDown(viewer.getByRole("img"), { key: "ArrowLeft" });
    fireEvent.keyDown(viewer.getByRole("img"), { key: "a" });
    expect(viewer.getByText("1 / 13")).toBeInTheDocument();
  });

  it("closes with the button or a click outside the photo, not on the photo", () => {
    const viewer = openPhoto(2);
    const dialog = screen.getByRole("dialog");
    fireEvent.click(viewer.getByRole("img"));
    expect(dialog).toHaveAttribute("open");
    fireEvent.click(dialog);
    expect(dialog).not.toHaveAttribute("open");
    expect(dialog).toBeEmptyDOMElement();

    fireEvent.click(screen.getByRole("button", { name: LIBRARY_PHOTOS[2].alt }));
    fireEvent.click(viewer.getByRole("button", { name: "閉じる" }));
    expect(dialog).not.toHaveAttribute("open");
  });
});
