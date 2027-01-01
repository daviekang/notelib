<template>
    <div class="notfound">
        <img class="notfound-img" src="./assets/empty-v2.png" alt="404" />
        <p class="notfound-title">页面不存在</p>
        <p class="notfound-desc">您访问的页面已被删除或地址有误</p>
    </div>
</template>
<style scoped lang="less">
.notfound {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background: #fff;
    box-sizing: border-box;
    padding: 0 20px;

    & .notfound-img {
        width: 160px;
        height: auto;
    }

    & .notfound-title {
        margin: 16px 0 0;
        font-size: 18px;
        font-weight: 500;
        color: #333;
    }

    & .notfound-desc {
        margin: 8px 0 0;
        font-size: 14px;
        color: #999;
    }
}
</style>