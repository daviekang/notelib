import { defineComponent } from "vue";
import { renderLabel } from "./label"
export default defineComponent({
    name: 'NICheckbox',
    inheritAttrs: false,
    props: {
        modelValue: { type: Array, default: () => [] },
        options: { type: Array, default: () => [] },
        label: String,
        error: String,
        readonly: { type: Boolean, default: false },
        required: { type: Boolean, default: false }
    },
    emits: ['update:modelValue'],
    setup(props, { attrs, emit }) {
        const { class: _class, ...restAttrs } = attrs;
        const handler = (value: any) => {
            if (props.readonly) return;
            const newValue = [...props.modelValue];
            if (newValue.includes(value)) {
                newValue.splice(newValue.indexOf(value), 1);
            } else {
                newValue.push(value);
            }
            emit('update:modelValue', newValue);
        }
        const render = () => (
            <div {...restAttrs} class={["ni-form-item", _class, props.readonly ? "is-readonly" : ""]}>
                {
                    renderLabel(props.label, props.required, props.readonly)
                }
                <div class="ni-form-item__content">
                    <div class="ni-checkbox__options">
                        {
                            props.options.map((item: any) =>
                                <label key={item.value}>
                                    <input
                                        type="checkbox"
                                        class="ni-checkbox__input"
                                        name={props.label}
                                        checked={props.modelValue.includes(item.value)}
                                        onChange={() => handler(item.value)} />{item.label}
                                </label>
                            )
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