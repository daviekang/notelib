import { defineComponent } from "vue";
import "../style/pageview.less";
export default defineComponent({
    name: "NIPageView",
    inheritAttrs: false,
    setup(props, { slots, attrs }) {
        const render = () => <div {...attrs} class={["ni-pageview"]} >
            {slots.header ? <div class="ni-pageview__pageheader">{slots.header()}</div> : null}
            <div class="ni-pageview__pagebody">{slots.default ? slots.default() : null}</div>
            {slots.footer ? <div class="ni-pageview__pagefooter">{slots.footer()}</div> : null}
        </div>;
        return render;
    }
});