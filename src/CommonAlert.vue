
<template>
  <div
    :class="[
      bgColor || alertTypeClasses.bg,
      isExpanded ? 'items-start' : 'items-center',
      !isContent ? '' : 'flex-nowrap !items-start',
      'flex gap-3 rounded-lg px-4 py-3',
      justifyContent
    ]"
    role="alert"
  >
    <div>
      <img
        v-if="imageIcon && (!icon || !iconName)"
        :src="imageIcon"
        alt=""
        class="size-[18px]"
      >
      <component
        :is="(icon || iconName)"
        v-else-if="!imageIcon && (icon || iconName)"
        :class="[iconColor || alertTypeClasses.icon, 'size-[18px]']"
      />
    </div>
  
    <slot name="content" />
    <div :class="[isExpanded ? 'flex-col' : 'flex-row', 'flex flex-auto flex-wrap justify-between gap-3']">
      <div
        :class="[
          isExpanded ? 'flex-col gap-1' : 'flex-row items-center gap-2',
          isSpaceBetween ? 'justify-between' : '',
          'flex flex-auto flex-wrap'
        ]"
      >
        <h5 :class="[textPrimaryColor || alertTypeClasses.textDark, 'text-sm font-medium']">
          {{ title }}
        </h5>
        <p :class="[textSecondaryColor || alertTypeClasses.textLight, 'text-sm']">
          {{ subTitle }}
        </p>
        <a
          v-if="link"
          target="_blank"
          :href="link"
          :class="[textSecondaryColor || alertTypeClasses.textLight, 'text-sm']"
        >{{ link }}</a>
      </div>
      <div
        v-if="isButton"
        class="flex items-center gap-3"
      >
        <div class="flex items-center">
          <button
            type="button"
            :class="[textPrimaryColor || alertTypeClasses.textDark, 'inline-flex cursor-pointer items-center gap-1 text-sm font-medium']"
            @click="onHandleViewDetails"
          >
            <span>{{ btnTitle }}</span> 
            <component
              :is="( btnIcon || 'OutlineArrowRightIcon')"
              v-if="!isExpanded"
              :class="[
                buttonImagePosition,
                (isRotate ? direction === 'left' ? 'rotation-left' : 'rotation-right' : ''),
                'size-[18px]'
              ]"
            />
          </button>
        </div>
        <div
          v-if="isExpanded"
          class="flex items-center"
        >
          <button
            type="button"
            :class="[textPrimaryColor || alertTypeClasses.textDark, 'text-sm font-medium']"
            @click="onHandleDismiss"
          >
            Dismiss
          </button>
        </div>
      </div>
      <slot name="button" />
    </div>
  </div>
</template>


<script setup>

import { computed } from 'vue';

const props = defineProps({
  icon: {
    type: String,   
    default: 'OutlineExclamationCircleIcon'
  },
  imageIcon: {
    type: String,
    default: null
  },
  title: {
    type: String,
    default: null
  },
  subTitle: {
    type: String,
    default: null
  },
  textPrimaryColor: {
    type: String,
    default: null
  },
  textSecondaryColor: {
    type: String,
    default: null
  },
  bgColor: {
    type: String,
    default: null
  },
  iconColor: {
    type: String,
    default: null
  },
  btnIcon: {
    type: String,
    default: null
  },
  link: {
    type: String,
    default: null
  },
  type: {
    type: String,
    default: 'default',
  },
  isExpanded: Boolean,
  isSpaceBetween: Boolean,
  isButton: {
    type: Boolean,
    default: true,
  },
  btnTitle: {
    type: String,
    default: 'View Detail',
  },
  btnIconPosition: {
    type: String,
    default: 'last',
  },
  isRotate: Boolean,
  direction: {
    type: String,
    default: '',
  },
  isContent: Boolean,
  justifyContent: {
    type: String,
    default: 'justify-between',
  },
});

const emit = defineEmits(['onHandleViewDetails', 'onHandleDismiss']);

const alertTypeClasses = computed(() => {
  switch (props.type) {
    case 'success':
      return {
        bg: 'bg-primary-350',
        textDark: 'text-primary-800',
        textLight: 'text-primary-400',
        icon: 'text-secondary-730',
      };
    case 'danger':
      return {
        bg: 'bg-redCust-110',
        textDark: 'text-redCust-720',
        textLight: 'text-redCust-270',
        icon: 'text-redCust-270',
      };
    case 'warning':
      return {
        bg: 'bg-warning-350',
        textDark: 'text-warning-650',
        textLight: 'text-warning-1010',
        icon: 'text-warning-700',
      };
    case 'info':
      return {
        bg: 'bg-purpleCust-360',
        textDark: 'text-purpleCust-800',
        textLight: 'text-purpleCust-750',
        icon: 'text-blueCust-400',
      };
    case 'lightinfo':
      return {
        bg: 'bg-blueCust-200',
        textDark: 'text-blueCust-780',
        textLight: 'text-blueCust-1850',
        icon: 'text-blueCust-1850',
      };
    default:
      return {
        bg: 'bg-grayCust-280',
        textDark: 'text-grayCust-1740',
        textLight: 'text-grayCust-910',
        icon: 'text-warning-1020',
      };
  }
});

const buttonImagePosition = computed(() => 
  props.btnIconPosition === 'first' ? 'order-first' : 'order-last'
);

const iconName = computed(() => {
  switch (props.type) {
    case 'success': return 'CheckCircleIcon';
    case 'danger': return 'XCircleIcon';
    default: return 'ExclamationCircleIcon';
  }
});


const onHandleViewDetails = () => emit('onHandleViewDetails');
const onHandleDismiss = () => emit('onHandleDismiss');
</script>
  
  <style scoped>
  .rotation-left {
    animation: spin-left 1s linear infinite;
  }
  @keyframes spin-left {
    from { transform: rotate(360deg); }
    to { transform: rotate(0deg); }
  }
  
  .rotation-right {
    animation: spin-right 1s linear infinite;
  }
  @keyframes spin-right {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  </style>