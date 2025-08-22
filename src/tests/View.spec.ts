import { render, screen } from "@testing-library/vue";
import { describe, expect, it } from "vitest";
import View from "@/View.vue";
import { snapshot } from "node:test";

describe.concurrent("View", () => {
  const viewText = "Hello from inside a View";

  it("render span correctly", async () => {
    const viewId = "viewId";
    render(View, {
      props: {
        element: "span",
        id: viewId,
      },
      slots: { default: viewText },
    });
    const view = await screen.findByText(viewText);

    expect(view.id).toBe(viewId);
    expect(view.innerHTML).toBe(viewText);
    expect(view.nodeName).toBe("SPAN");
  });
  it("snapshot matches", () => {
    const wrapper = render(View, { props: { element: "div" } });
    expect(wrapper).toMatchSnapshot();
  });
});
