<template>
  <ion-page>
    <ion-content :fullscreen="true" class="dark-theme">
      <div class="main-container">
        <!-- Header / Refresh -->
        <div class="header-actions">
          <h2 class="page-title">Markets</h2>
          <button class="refresh-icon-btn" @click="loadData">
            <ion-icon :icon="refreshOutline" />
          </button>
        </div>

        <div class="crypto-list">
          <div v-for="item in tickers" :key="item.id" class="crypto-item">
            <!-- Left: Icon + Name/Symbol -->
            <div class="left-col">
              <img 
                :src="`https://c1.coinlore.com/img/25x25/${item.nameid}.png`" 
                @error="handleImageError"
                class="coin-icon" 
                alt="icon"
              />
              <div class="name-info">
                <span class="coin-name">{{ item.name }}</span>
                <span class="coin-symbol">{{ item.symbol }}</span>
              </div>
            </div>

            <!-- Center: Sparkline (Simulated) -->
            <div class="center-col">
              <svg viewBox="0 0 100 30" class="sparkline">
                <path 
                  :d="generateSparklinePath(item.percent_change_24h)" 
                  fill="none" 
                  :stroke="getColor(item.percent_change_24h)" 
                  stroke-width="2"
                />
              </svg>
            </div>

            <!-- Right: Price + Change -->
            <div class="right-col">
              <span class="coin-price">${{ formatPrice(item.price_usd) }}</span>
              <span 
                class="coin-change"
                :class="getChangeClass(item.percent_change_24h)"
              >
                {{ item.percent_change_24h }}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonIcon } from '@ionic/vue';
import { refreshOutline } from 'ionicons/icons';
import { ref, onMounted } from 'vue';
import { CryptoService, type CryptoTicker } from '../services/CryptoService';

const tickers = ref<CryptoTicker[]>([]);

const loadData = async () => {
  try {
    tickers.value = await CryptoService.getTickers();
  } catch (e) {
    console.error(e);
  }
};

const formatPrice = (price: string) => {
  const num = parseFloat(price);
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const getChangeClass = (change: string) => {
  return parseFloat(change) >= 0 ? 'positive' : 'negative';
};

const getColor = (change: string) => {
  return parseFloat(change) >= 0 ? '#4caf50' : '#f44336';
};

const handleImageError = (e: Event) => {
  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/25';
};

// Simulate a sparkline path based on whether it's going up or down
// Simulate a smoother sparkline path
const generateSparklinePath = (change: string) => {
  const isPositive = parseFloat(change) >= 0;
  // Bezier curve simulation for smoother look
  if (isPositive) {
    return "M0,25 C20,25 20,10 50,15 S80,5 100,5"; 
  } else {
    return "M0,5 C20,5 20,20 50,15 S80,25 100,25";
  }
};

onMounted(() => {
  loadData();
});
</script>

<style scoped>
/* Dark Theme Background */
.dark-theme {
  --background: #0d0d0d; /* Darker black */
  --color: #ffffff;
}

.main-container {
  padding: 20px 24px;
  background-color: #0d0d0d;
  min-height: 100%;
  color: white;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-top: 10px;
}

.page-title {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.refresh-icon-btn {
  background: none;
  border: none;
  color: #666;
  font-size: 22px;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.refresh-icon-btn:active {
  background-color: rgba(255, 255, 255, 0.1);
}

.crypto-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.crypto-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid #1f1f1f;
}

/* Left Column */
.left-col {
  display: flex;
  align-items: center;
  width: 150px;
}

.coin-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  margin-right: 14px;
  background-color: #1f1f1f;
}

.name-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.coin-name {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.2;
}

.coin-symbol {
  font-size: 13px;
  color: #888888;
  text-transform: uppercase;
  margin-top: 4px;
  font-weight: 500;
}

/* Center Column (Sparkline) */
.center-col {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 40px;
  padding: 0 10px;
}

.sparkline {
  width: 100%;
  max-width: 80px;
  height: 25px;
  overflow: visible;
}

/* Right Column */
.right-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  min-width: 90px;
}

.coin-price {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.2;
}

.coin-change {
  font-size: 13px;
  margin-top: 4px;
  font-weight: 500;
}

.positive {
  color: #4caf50;
}

.negative {
  color: #f44336;
}
</style>
