/** @type {import('stylelint').Config} */
export default {
    extends: ['stylelint-config-standard'],
    plugins: ['stylelint-order'],
    rules: {
        // 属性排序
        'order/properties-alphabetical-order': true,

        // 允许未知的伪类（用于支持 TailwindCSS）
        'selector-pseudo-class-no-unknown': [
            true,
            {
                ignorePseudoClasses: ['global'],
            },
        ],

        // 允许未知的@规则（用于支持 TailwindCSS）
        'at-rule-no-unknown': [
            true,
            {
                ignoreAtRules: ['tailwind', 'apply', 'layer', 'config', 'variants', 'responsive', 'screen'],
            },
        ],

        // 允许自定义属性
        'property-no-unknown': [
            true,
            {
                ignoreProperties: [],
            },
        ],
    },
};
