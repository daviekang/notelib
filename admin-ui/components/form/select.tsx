import { defineComponent } from "vue";
import { renderLabel } from "./label"
export default defineComponent({
    name: "NISelect",
    inheritAttrs: false,
    props: {
        modelValue: [String, Number],
        options: { type: Array, default: () => [] },
        label: String,
        error: String,
        labelKey: {
            type: String,
            default: "label"
        },
        valueKey: {
            type: String,
            default: "value"
        },
        readonly: { type: Boolean, default: false },
        required: { type: Boolean, default: false }
    },
    setup(props, { attrs, emit }) {
        const { class: _class } = attrs;
        const render = () => (
            <div class={["ni-form-item", _class, props.readonly ? "is-readonly" : null]}>
                {
                    renderLabel(props.label, props.required, props.readonly)
                }
                <div class="ni-form-item__content">
                    <select class="ni-select__options"
                        value={props.modelValue}
                        name={props.label}
                        onChange={(e) => {
                            if (props.readonly) {
                                (e.target as HTMLSelectElement).value = String(props.modelValue);
                                return;
                            }
                            emit('update:modelValue', (e.target as HTMLInputElement).value);
                        }}>
                        {
                            props.options.map((item: any) => <option value={item[props['valueKey']]}>{item[props["labelKey"]]}</option>)
                        }
                    </select>
                    {
                        props.error ? <span class="ni-form-item__error">{props.error}</span> : null
                    }
                </div>

            </div>
        )
        return render;
    }
});