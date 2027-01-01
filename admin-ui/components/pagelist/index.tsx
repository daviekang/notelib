import { defineComponent } from "vue";
import "../style/pagelist.less";
export default defineComponent({
    name: 'NIPageList',
    inheritAttrs: false,
    setup(props, { slots, attrs }) {
        const render = () => (
            <div {...attrs} class={["ni-pagelist"]}>
                {/* 导航区暂时留空 */}
                {/* <div class="list-top"></div> */}
                {/* 筛选区 */}
                {slots.filter ? <div class="ni-pagelist__filter">{slots.filter()}</div> : null}
                {/* 操作区 */}
                {slots.operation ? <div class="ni-pagelist__operation">{slots.operation()}</div> : null}
                {slots.default ? slots.default() : null}
            </div>
        )
        return render
    }
});
