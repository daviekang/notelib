import { defineComponent, shallowReactive, computed, shallowRef, watch, inject } from "vue";
import emptyImg from "./assets/empty-v2.png";
import type { HttpRequest } from "../../utils";

export default defineComponent({
    name: "NIScrollList",
    inheritAttrs: false,
    emits: ['update:items'],
    props: ['fetchargs', 'fetchpath'],
    setup(props, { slots, emit }) {
        const httpRequest = inject<HttpRequest>('http')!;
        /**
         * 分页数据控制器
         */
        const ctor = shallowReactive({
            allcount: 0, // 总条数
            currentcount: 0, // 当前页条数
            currentpage: 1, // 当前页码
            loading: false, // 加载中
            pagesize: 20,// 每页多少条
        });
        // 初始页码
        const jumpPage = shallowRef(1);
        // 最大页码数
        const maxPage = computed(() => {
            // 最小就是1 最大用向上取整求
            return Math.max(1, Math.ceil(ctor.allcount / ctor.pagesize))
        });
        /**
         * ctor.loading保护
         * 发起请求后收到结果前不能显示empty图片
         */
        const showTable = computed(() => {
            return ctor.allcount > 0 || ctor.loading
        });
        /**
         * 
         * @param direction 上一页 | 下一页
         */
        const clickHandle = (direction: string) => {
            if (direction == "prev" && ctor.currentpage > 1) {
                ctor.currentpage--;
            }
            else if (direction == "next" && ctor.currentpage < maxPage.value) {
                ctor.currentpage++;
            }
        };
        /**
         * 是否可以点击上一页 下一页
         * @param direction 
         * @returns 
         */
        const isDisable = (direction: string) => {
            if (direction == "prev") {
                // 小于等于第一页不能
                return ctor.currentpage <= 1;
            }
            if (direction == "next") {
                // 大于等于最大页不能
                return ctor.currentpage >= maxPage.value;
            }
            // 防御
            return false;
        }
        /**
         * 跳转至x页
         */
        const handleJump = () => {
            const num = Number(jumpPage.value);
            /**
             * !Number.isFinite()
             * 是正的Infinity,是负的Infinity或是NaN
             */
            if (!Number.isFinite(num) || num < 1) {
                jumpPage.value = ctor.currentpage
                return;
            }
            /**
             * 如果num为12.9小数
             * 向下取整处理
             */
            const target = Math.min(Math.floor(num), maxPage.value);
            jumpPage.value = target;
            /**
             * 和上一次不相等触发更新
             * 减少dom更新次数
             */
            if (target !== ctor.currentpage) {
                ctor.currentpage = target;
            }
        };
        // 每页多少条
        const pageSizeArr = [20, 50, 80];
        const requestArgs = computed(() => {
            // 页码、当前页、fetchargs 发生变化触发请求接口
            return {
                page: ctor.currentpage,
                pagesize: ctor.pagesize,
                ...props.fetchargs
            }
        });
        watch(() => ctor.pagesize, () => {
            // 每页多少条发生变化触发
            // ->requestArgs->fetch();
            ctor.currentpage = 1;
        });
        const fail = () => {
            emit('update:items', []);
            ctor.allcount = 0;
            ctor.currentcount = 0;
        }
        const fetch = async () => {
            ctor.loading = true;
            try {
                // 接口回来数据
                const res = await httpRequest.post(props.fetchpath, requestArgs.value);
                if (res.code != 0) {
                    fail();
                    return;
                }
                // 赋值给ctor
                ctor.allcount = res.data.total;
                ctor.currentcount = res.data.list.length;
                // 向上抛数据
                emit('update:items', res.data.list);
            } catch (error) {
                // 如果有错误
                fail();
                console.error(`error:${error}`);
            } finally {
                // 无论成功失败都重置loading
                ctor.loading = false;
            }
        };
        watch(requestArgs, () => {
            // requestArgs 发生变化触发请求接口
            fetch();
        }, { immediate: true });
        watch(() => ctor.currentpage, (newV, oldV) => {
            // 点击上一页下一页,同步至jumpPage
            jumpPage.value = newV;
        }, {
            immediate: true
        })

        const render = () => (
            <div class="ni-scrolllist">
                {
                    showTable
                        ?
                        // 有数据,渲染数据盒子
                        <div class="ni-scrolllist__body">
                            {/* ni-scrolllist__data传插槽 */}
                            <div class="ni-scrolllist__data">
                                {
                                    slots.default ? slots.default() : null
                                }
                            </div>
                            {/* ni-scrolllist__page渲染分页 */}
                            <div class="ni-scrolllist__page">
                                <div class="ni-scrolllist__page-lpanel">
                                    <span>总共{ctor.allcount}条</span>
                                </div>
                                <div class="ni-scrolllist__page-rpanel">
                                    <div class="ni-scrolllist__page-size">
                                        <i>每页</i>
                                        <select
                                            value={ctor.pagesize}
                                            onChange={(e) => {
                                                const el = e.target as HTMLSelectElement
                                                ctor.pagesize = Number(el.value);
                                            }}>
                                            {
                                                pageSizeArr.map(value => {
                                                    return <option key={value} value={value}>{value}</option>
                                                })
                                            }
                                        </select>
                                        <i>条</i>
                                    </div>
                                    <ul class="ni-scrolllist__page-list">
                                        <li class={['ni-scrolllist__page-item', 'ni-scrolllist__page-prev', isDisable('prev') ? "ni-scrolllist__page-item--disabled" : ""]} onClick={() => clickHandle('prev')}></li>
                                        <li class={['ni-scrolllist__page-item', 'ni-scrolllist__page-next', isDisable('next') ? "ni-scrolllist__page-item--disabled" : ""]} onClick={() => clickHandle('next')}></li>
                                        <li class="ni-scrolllist__page-item ni-scrolllist__page-jump">
                                            跳至<input type="text" onChange={() => { handleJump() }} value={jumpPage.value} />页
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        :
                        // 没有数据,渲染空盒子
                        <div class="ni-scrolllist__empty">
                            <div class="empty_content">
                                <img src={emptyImg} />
                                <span class="text">暂无数据</span>
                            </div>
                        </div>
                }
            </div>
        );
        return render;
    }
})