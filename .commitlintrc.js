/** @type {import('@commitlint/types').UserConfig} */
export default {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-enum': [
            2,
            'always',
            [
                'feat',     // 新功能
                'fix',      // 修复bug
                'docs',     // 文档更新
                'style',    // 代码格式调整
                'refactor', // 重构
                'perf',     // 性能优化
                'test',     // 测试
                'chore',    // 构建/工具链更新
                'revert',   // 回滚
                'build',    // 构建系统
            ],
        ],
        'subject-case': [0],
    },
};
