import { defineComponent, computed } from "vue";
import type { PropType } from "vue";
import { renderLabel } from "./label";
import type { IInputType } from "../../types/shims-input";
export default defineComponent({
    name: 'NIText',
    inheritAttrs: false,
    props: {
        modelValue: [String, Number],
        label: String,
        error: String,
        readonly: { type: Boolean, default: false },
        required: { type: Boolean, default: false },
        type: {
            type: String as PropType<IInputType>,
            default: 'text'
        }
    },
    setup(props, { emit, attrs }) {
        const dataObj = computed({
            get: () => {
                return props.modelValue;
            },
            set: (val) => {
                emit('update:modelValue', val);
            }
        });
        const { class: _class, ...restAttrs } = attrs;
        const render = () => (
            <div class={["ni-form-item", _class, props.readonly ? "is-readonly" : null]}>
                {
                    renderLabel(props.label, props.required, props.readonly)
                }
                <div class="ni-form-item__content">
                    <input
                        {...restAttrs}
                        type={props.type}
                        placeholder="请输入"
                        readonly={props.readonly}
                        class="ni-input"
                        v-model={dataObj.value} />
                    {
                        props.error ? <span class="ni-form-item__error">{props.error}</span> : null
                    }
                </div>
            </div>
        )
        return render
    }
});