import { defineComponent } from "vue";
import { renderLabel } from "./label";
export default defineComponent({
    name: 'NIItem',
    props: {
        label: String,
        readonly: { type: Boolean, default: false },
        required: { type: Boolean, default: false },
    },
    inheritAttrs: false,
    setup(props, { attrs, slots }) {
        const { class: _class, ...restAttrs } = attrs;
        const render = () => (
            <div {...restAttrs} class={["ni-form-item", _class]}>
                {
                    renderLabel(props.label, props.required, props.readonly)
                }
                <div class="ni-form-item__content">
                    {slots.default?.()}
                </div>
            </div>
        )
        return render
    }
});