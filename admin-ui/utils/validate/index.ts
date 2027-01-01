import { ElMessage } from "element-plus";
import type { IValidateValue } from "../../types/shims-validate";

const rules = {
    'phone': (value: IValidateValue) => /^1[3-9]\d{9}$/.test(String(value)),
    'require': (value: IValidateValue) => value != null && value !== '',
    'number': (value: IValidateValue) => /^\d+(\.\d+)?$/.test(String(value)),
};

type IRuleKey = keyof typeof rules;

export const check = (value: IValidateValue, exprStr: IRuleKey | IRuleKey[], msg = "验证失败", isToast = false): string => {
    const list = Array.isArray(exprStr) ? exprStr : [exprStr];
    for (const key of list) {
        if (!rules[key](value)) {
            if (isToast) ElMessage({ message: msg, type: 'error' });
            return msg;
        }
    }
    return "";
};
