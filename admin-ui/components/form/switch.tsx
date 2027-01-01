import { defineComponent, shallowRef } from "vue";
export default defineComponent({
    name: "NISwitch",
    inheritAttrs: false,
    props: {
        modelValue: {
            type: Boolean,
            default: false
        }
    },
    setup(props, { emit, attrs }) {
        let initValue = shallowRef();
        initValue.value = props.modelValue;
        const handleClick = () => {
            initValue.value = !initValue.value;
            emit('update:modelValue', initValue.value);
        };
        const render = () => (
            <div class={['ni-switch', attrs.class, initValue.value ? "is-active" : null]} onClick={handleClick}>
                <span class="ni-switch__core">
                    <span class="ni-switch__button"></span>
                </span>
            </div>
        );
        return render;
    }
});