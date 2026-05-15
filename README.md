# @vuenice/alert

Vue 3 alert component for displaying notifications and messages with various types and styles.

## Installation

```bash
npm install @vuenice/alert
```

## Usage

### Composition API (Recommended)

```vue
<template>
  <VueNiceAlert type="success" title="Success!" subTitle="Your action was completed successfully." />
</template>

<script setup>
import VueNiceAlert from '@vuenice/alert'
</script>
```

### Optional API

```vue
<template>
  <VueNiceAlert type="success" title="Success!" subTitle="Your action was completed successfully." />
</template>

<script>
import VueNiceAlert from '@vuenice/alert'

export default {
  components: {
    VueNiceAlert
  }
}
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `String` | `'default'` | Alert type: `'default'`, `'success'`, `'danger'`, `'warning'`, `'info'`, `'lightinfo'` |
| `title` | `String` | `null` | Main title text |
| `subTitle` | `String` | `null` | Subtitle/description text |
| `icon` | `String` | `'OutlineExclamationCircleIcon'` | Custom icon component name |
| `imageIcon` | `String` | `null` | URL for custom image icon |
| `iconColor` | `String` | `null` | Custom icon color class |
| `textPrimaryColor` | `String` | `null` | Custom primary text color class |
| `textSecondaryColor` | `String` | `null` | Custom secondary text color class |
| `bgColor` | `String` | `null` | Custom background color class |
| `link` | `String` | `null` | Optional link URL |
| `isExpanded` | `Boolean` | `false` | Show expanded view with dismiss button |
| `isSpaceBetween` | `Boolean` | `false` | Use space-between justify |
| `isButton` | `Boolean` | `true` | Show action button |
| `btnTitle` | `String` | `'View Detail'` | Button text |
| `btnIcon` | `String` | `null` | Custom button icon |
| `btnIconPosition` | `String` | `'last'` | Icon position: `'first'` or `'last'` |
| `isRotate` | `Boolean` | `false` | Enable rotation animation on button icon |
| `direction` | `String` | `''` | Rotation direction: `'left'` or `'right'` |
| `isContent` | `Boolean` | `false` | Use flex-nowrap layout |
| `justifyContent` | `String` | `'justify-between'` | Justify content class |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `onHandleViewDetails` | - | Emitted when view details button is clicked |
| `onHandleDismiss` | - | Emitted when dismiss button is clicked |

## Slots

| Slot | Description |
|------|-------------|
| `content` | Custom content area |
| `button` | Custom button area |

## Alert Types

```vue
<!-- Default -->
<VueNiceAlert type="default" title="Default Alert" subTitle="This is a default alert message." />

<!-- Success -->
<VueNiceAlert type="success" title="Success!" subTitle="Your action was completed." />

<!-- Danger -->
<VueNiceAlert type="danger" title="Error" subTitle="Something went wrong." />

<!-- Warning -->
<VueNiceAlert type="warning" title="Warning" subTitle="Please review before proceeding." />

<!-- Info -->
<VueNiceAlert type="info" title="Info" subTitle="Here's some information." />

<!-- Light Info -->
<VueNiceAlert type="lightinfo" title="Note" subTitle="Additional details here." />
```

## Examples

### With Custom Link

```vue
<VueNiceAlert 
  type="warning" 
  title="Update Available" 
  subTitle="A new version is available."
  link="https://example.com/update"
/>
```

### Expanded with Dismiss

```vue
<VueNiceAlert 
  type="info" 
  title="New Feature" 
  subTitle="Check out our new dashboard!"
  :is-expanded="true"
  @on-handle-dismiss="handleDismiss"
/>
```

### With Button Action

```vue
<VueNiceAlert 
  type="success" 
  title="Order Placed" 
  subTitle="Your order #12345 has been placed."
  :is-button="true"
  btn-title="View Order"
  @on-handle-view-details="viewOrder"
/>
```

## License

MIT