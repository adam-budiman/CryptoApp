<template>
  <div class="preview-container">
    <div class="phone-frame">
      <div class="notch"></div>
      <div class="screen">
        <iframe src="/home" class="app-frame"></iframe>
      </div>
    </div>
    <div class="instruction">
      <p>This is a simulated mobile view.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// No script needed for this wrapper
</script>

<style scoped>
.preview-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f0f2f5;
  padding: 20px;
}

.phone-frame {
  width: 375px;
  height: 812px;
  background-color: #333;
  border-radius: 40px;
  padding: 15px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.3);
  position: relative;
  box-sizing: border-box;
}

.notch {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 150px;
  height: 30px;
  background-color: #333;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  z-index: 10;
}

.screen {
  width: 100%;
  height: 100%;
  background-color: white;
  border-radius: 30px;
  overflow: hidden;
  position: relative;
}

.app-frame {
  width: 100%;
  height: 100%;
  border: none;
}

.instruction {
  margin-top: 20px;
  color: #666;
  font-family: sans-serif;
}
</style>
