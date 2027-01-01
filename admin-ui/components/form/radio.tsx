import { defineComponent } from "vue";
import { renderLabel } from "./label"
export default defineComponent({
    name: 'NIRadio',
    inheritAttrs: false,
    props: {
        modelValue: [String, Number],
        options: { type: Array, default: () => [] },
        label: String,
        error: String,
        readonly: { type: Boolean, default: false },
        required: { type: Boolean, default: false }
    },
    emits: ['update:modelValue'],
    setup(props, { attrs, emit }) {
        const { class: _class, ...restAttrs } = attrs;
        const render = () => (
            <div {...restAttrs} class={["ni-form-item", _class, props.readonly ? "is-readonly" : ""]}>
                {
                    renderLabel(props.label, props.required, props.readonly)
                }
                <div class="ni-form-item__content ">
                    <div class="ni-radio__options">
                        {
                            props.options.map((item: any) =>
                                <label key={item.value}>
                                    <input
                                        type="radio"
                                        class="ni-radio__input"
                                        name={props.label}
                                        checked={item.value == props.modelValue}
                                        onChange={() => {
                                            if (props.readonly) return;
                                            emit('update:modelValue', item.value)
                                        }}
                                    />{item.label}
                                </label>)
                        }
                    </div>
                    {
                        props.error ? <span class="ni-form-item__error">{props.error}</span> : null
                    }
                </div>

            </div>
        )
        return render;
    }
})