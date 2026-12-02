<template>
    <transition name="menu">
    <div v-if="isOpen" class="window" id="start-menu-up" ref="menuEl">
        <div class="title-bar" id="start-menu-title-bar" :style="{ width: menuWidth + 'px' }">
            <span class="start-menu-title">WDNMD 98 Simulator for NAVI</span>
        </div>
        <div id="buttonstart">
            <div><button @click="closeWindow('mymusic')" class="Music">
                    <img src="/assets/icos/wm-4.png" alt="">
                    <div>A Music player</div>
                </button>
            </div>
            <div>
                <button @click="closeWindow('lain')" class="God">
                    <img src="/assets/icos/computer_explorer_cool-0.png" alt="">
                    <div>Just Lain'GOD'</div>
                </button>
            </div>
            <div>
                <button @click="closeWindow('game')" classs="Game">
                    <img src="/assets/icos/joystick-5.png" alt="">
                    <div>A STG Game</div>
                </button>
            </div>
            <div>
                <button @click="closeWindow('touhoustg')" classs="Game">
                    <img src="/assets/icos/windows-0.png" alt="">
                    <div>Touhou like</div>
                </button>
            </div>
            <div>
                <button @click="closeWindow('koishi')" classs="Game">
                    <img src="/assets/icos/koishi_eye-0.png" alt="">
                    <div>被秋天忘掉</div>
                </button>
            </div>
            <div>
                <button @click="closeWindow('netscape')" classs="Game">
                    <img src="/assets/icos/netscape-0.png" alt="">
                    <div style="font-size: x-small;">Netscape Navigator</div>
                </button>
            </div>
            <div class="Refresh">
                <button @click="reload()" class="re">
                    <img src="/assets/icos/msg_error-0.png" alt="">
                    <div>Refresh</div>
                </button>
            </div>
        </div>
    </div>
    </transition>
</template>

<script setup>
import "98.css"
import { useRouter } from 'vue-router';
const router = useRouter()
import { defineProps, inject, ref, onMounted, onBeforeUnmount } from 'vue';
const props = defineProps({
    isOpen: Boolean
});

// 竖排标题条长度跟着菜单高度走（rotate 后 width 就是竖向长度）
const menuEl = ref(null);
const menuWidth = ref(370);
let ro = null;
onMounted(() => {
    if (!menuEl.value) return;
    ro = new ResizeObserver((entries) => {
        const h = Math.round(entries[0].contentRect.height);
        menuWidth.value = Math.max(h - 10, 100);
    });
    ro.observe(menuEl.value);
});
onBeforeUnmount(() => { if (ro) ro.disconnect(); });

//下面为控制窗口的开启
const updateWindowStatus = inject('updateWindowStatus');

// 打开窗口的函数
function closeWindow(windowId) {
    updateWindowStatus(windowId, false);
}
function reload() {
    router.push({ name: 'Boot' })
}
</script>

<style scoped>
#start-menu-up {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    position: relative;
    min-height: 380px;
    height: auto;
    width: 200px;
    z-index: 9999;
    border-radius: 5px;
    overflow: hidden;
    transform-origin: left bottom;
}

.menu-enter-active {
    transition: transform .13s cubic-bezier(.22, .9, .34, 1.15), opacity .11s ease-out;
}

.menu-leave-active {
    transition: transform .09s ease-in, opacity .09s ease-in;
}

.menu-enter-from,
.menu-leave-to {
    opacity: 0;
    transform: translateY(14px) scaleY(.94);
}

#buttonstart {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    flex: 1 1 auto;
    width: 100%;
}

#start-menu-title-bar {
    background: linear-gradient(90deg, navy, #1084d0);
    font-size: large;
    color: silver;
    padding: 5px;
    transform: rotate(270deg);
    transform-origin: left top;
    height: 30px;
    position: absolute;
    top: 100%;
    left: 3px;
    box-shadow: inset -1px -1px #0a0a0a, inset 1px 1px #dfdfdf, inset -2px -2px grey, inset 2px 2px #fff;
}

.start-menu-title {
    font-weight: bold;
}

button {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 8px;
}

button {
    font-size: small;
    width: 159px;
    height: 40px;
    text-align: left;
    transition: background-color 0.3s ease;
}

button:hover {
    color: silver;
    text-align: center;
    background-color: #1d50be;
}

img {
    width: 25px;
    height: 25px;
    flex-shrink: 0;
}

.Refresh {
    margin-top: auto;
    padding-top: 16px;
}
</style>
