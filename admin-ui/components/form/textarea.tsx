import { computed, defineComponent } from "vue";
import { renderLabel } from "./label"
export default defineComponent({
    name: 'NITextarea',
    inheritAttrs: false,
    props: {
        modelValue: [String, Number],
        label: String,
        error: String,
        readonly: { type: Boolean, default: false },
        required: { type: Boolean, default: false }
    },
    emits: ['update:modelValue'],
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
                    <textarea
                        class="ni-input ni-textarea"
                        placeholder="请输入"
                        {...restAttrs}
                        readonly={props.readonly}
                        v-model={dataObj.value}
                    ></textarea>
                    {
                        props.error ? <span class="ni-form-item__error">{props.error}</span> : null
                    }
                </div>
            </div>
        )
        return render;
    }
})
