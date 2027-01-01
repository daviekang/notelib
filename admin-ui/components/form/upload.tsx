import { defineComponent, ref, shallowRef, type PropType, inject, readonly } from "vue";
import { renderLabel } from "./label"
import NIScrollList from "../scroll-list";
import  NIPageList from "../pagelist";
import type { HttpRequest } from "../../utils";
import { ElMessage } from "element-plus";
import type {FileObject,UploadData,ApiResponse} from "../../types/shims-upload";

export default defineComponent({
    name: "NIUpload",
    props: {
        modelValue: {
            type: Array as PropType<string[]>,
            default: () => []
        },
        multiple: {
            type: Boolean,
            default: false
        },
        accept: {
            type: String,
            default: ""
        },
        maxCount: {
            type: Number,
            default: 0
        },
        label: {
            type: String,
            default: "图片上传"
        },
        error:{
            type:String,
            default:""
        },
        required:{
            type:Boolean
        },
        readonly:{
            type:Boolean
        }
    },
    inheritAttrs: false,
    setup(props, ctx) {
        const httpRequest = inject<HttpRequest>('http')!;
        const BASE_URL = inject('BASE_URL');
        const UPLOAD_PATH = inject('UPLOAD_PATH');
        const fileRef = ref<HTMLInputElement | null>(null);
        const fail = shallowRef(0);
        const success = shallowRef(0);

        /**
         * 上传接口
         * @param list 
         */
        const uploadFiles = async (list: File[]) => {
            let merged = [...props.modelValue];
            for (let i = 0; i < list.length; i++) {
                const formData = new FormData();
                formData.append('file', list[i]);
                try {
                    let uploadUrl = `${UPLOAD_PATH}?ts=${i + "-" + Date.now()}`;
                    const res = await httpRequest.post<ApiResponse<UploadData>>(uploadUrl, formData);
                    if (res.code === 0 && res.data?.url) {
                        success.value++;
                        const formatUrl = `${BASE_URL}${res.data.url}`;
                        merged = [...merged, formatUrl];
                        ctx.emit('update:modelValue', merged);
                    } else {
                        fail.value++;
                    }
                } catch (e) {
                    fail.value++;
                }
            }
        };
        /**
         * 点击上传
         * @returns 
         */
        const upload = async () => {
            const input = fileRef.value;
            if (!input || !input.files || input.files.length == 0) return;
            let array = Array.from(input.files);
            // 验证size
            const remain = props.maxCount - props.modelValue.length;
            if (props.maxCount > 0 && array.length > remain) {
                ElMessage.warning(`最多上传 ${props.maxCount} 张, 已选中 ${props.modelValue.length} 张`);
                return;
            }
            await uploadFiles(array);
        };
        /**
         * 删除图片
         * @param item 
         */
        const del = (item: string) => {
            const newUrls = props.modelValue.filter(_item => {
                return _item != item;
            });
            // 向外抛出
            ctx.emit('update:modelValue', newUrls);
        };
        const selectFile = ref<string[]>([]);
        /**
         * 构建已选中的数组
         * @param event 
         * @param item 
         */
        const handleSelect = (event: Event, item: FileObject) => {
            let el = event.target as HTMLInputElement || null;
            let checked = el.checked;
            // 只能选一张:勾新的直接替换旧的
            if (props.maxCount === 1) {
                selectFile.value = checked ? [item.name] : [];
                return;
            }
            if (checked) {
                selectFile.value.push(item.name);
            } else {
                selectFile.value = selectFile.value.filter(_item => {
                    return _item != item.name;
                });
            }
        }
        /**
         * 当前项在不在selectFile,判断是否选中
         * @param item 
         * @returns 
         */
        const isCheck = (item: FileObject) => {
            let result = selectFile.value.includes(item.name);
            return result;
        }
        /**
         * 弹窗里还能再选几张
         * 单张是覆盖语义,不扣减已选;多张是追加,要扣掉页面上已有的
         * @returns 
         */
        const remain = () => {
            // 0 或未传表示不限
            if (!props.maxCount) {
                return Infinity;
            }
            if (props.maxCount === 1) {
                return 1;
            }
            return Math.max(props.maxCount - props.modelValue.length, 0);
        }
        /**
         * 排除已经选中的,剩下的非选中是否禁用
         * @param item 
         * @returns 
         */
        const isDisabled = (item: FileObject) => {
            // 已勾选的始终能取消
            if (isCheck(item)) {
                return false;
            }
            return selectFile.value.length >= remain();
        };
        const visible = shallowRef(false);
        const itemsArr = ref<FileObject[]>([]);
        const selected = () => {
            const picked = itemsArr.value.filter(it => selectFile.value.includes(it.name)).map(it => `${BASE_URL}${it.url}`);
            // 只能选一张:新选的直接覆盖旧的
            if (props.maxCount === 1) {
                ctx.emit('update:modelValue', picked.slice(0, 1));
                visible.value = false;
                return;
            }
            const merged = [...props.modelValue];
            const limit = props.maxCount || Infinity;
            for (const u of picked) {
                // 到上限就不再加了
                if (merged.length >= limit) break;
                if (!merged.includes(u)) merged.push(u);
            }
            ctx.emit('update:modelValue', merged);
            visible.value = false;
        }
        const render = () => (
            <div class="ni-form-item ni-upload">
                {
                    renderLabel(props.label, props.required, props.readonly)
                }
                <div class="ni-form-item__content">
                    <div class="ni-upload__panel">
                    <ul class="ni-upload__list">
                        {
                            props.modelValue.length > 0
                                ?
                                props.modelValue.map(item => {
                                    return (
                                        <li class="ni-upload__item">
                                            <img src={item} alt="" class="ni-upload__item-img" />
                                            <i class="ni-upload__item-del" onClick={() => del(item)}>x</i>
                                        </li>
                                    )
                                })
                                :
                                null
                        }
                    </ul>
                    <div class="ni-upload__row">
                        <div class="upload-handle">
                            {/* <span class="ni-upload__handle-text">选择文件</span> */}
                            <input type="file" ref={fileRef} multiple={props.multiple} accept={props.accept} />
                        </div>
                        <button class="primary-btn" onClick={upload}>上传</button>
                        <button class="primary-btn" onClick={() => { selectFile.value = []; visible.value = true; }}>从素材库选择</button>
                    </div>
                </div>
                {
                     props.error ? <span class="ni-form-item__error">{props.error}</span> : null
                }
                </div>
                
                <el-dialog v-model={visible.value} title="选择图片" close-on-click-modal={false} destroy-on-close={true} onClosed={() => { selectFile.value = []; }}>
                    <NIPageList style={{height:'400px'}}>
                        <NIScrollList fetchpath={'/admin/upload/list'} v-model:items={itemsArr.value}>
                            <div class="ni-upload__grid"> 
                                {itemsArr.value.map(item=>(
                                    <div class="ni-upload__grid-item">
                                        <input 
                                        type="checkbox" 
                                        class="ni-upload__grid-checkbox" 
                                        onChange={(e)=>handleSelect(e,item)}
                                        checked={isCheck(item)}
                                        disabled={isDisabled(item)}
                                        />
                                        <div class="ni-upload__grid-img">
                                            <img src={BASE_URL+item.url} alt="" />
                                        </div>
                                        <div class="ni-upload__grid-bottom">
                                            <span class="ni-upload__grid-name">{item.name}</span>
                                            <span class="ni-upload__grid-info">{item.width}*{item.height}</span>
                                        </div>
                                    </div>
                                 ))}
                            </div>
                        </NIScrollList>
                        <div class="ni-upload__dialog-footer">
                            <button class="primary-btn" onClick={()=>selected() }>确定</button>
                        </div>
                    </NIPageList>
                </el-dialog>
            </div>
        );
        return render;
    }
});
