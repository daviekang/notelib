export const renderLabel = (label: string = "", required: boolean = false, readonly: boolean = false) => (
    <span class="ni-form-item__label">{label}{required && !readonly ? <span class="ni-form-item__required">*</span> : null}
    </span>
)