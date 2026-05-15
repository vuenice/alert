import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import VueNiceAlert from '../src/CommonAlert.vue'

describe('VueNiceAlert', () => {
  it('renders with default props', () => {
    const wrapper = mount(VueNiceAlert)
    expect(wrapper.exists()).toBe(true)
  })

  it('renders title correctly', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { title: 'Test Title' }
    })
    expect(wrapper.text()).toContain('Test Title')
  })

  it('renders subtitle correctly', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { subTitle: 'Test Subtitle' }
    })
    expect(wrapper.text()).toContain('Test Subtitle')
  })

  it('applies correct classes for success type', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { type: 'success' }
    })
    expect(wrapper.classes()).toContain('bg-primary-350')
  })

  it('applies correct classes for danger type', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { type: 'danger' }
    })
    expect(wrapper.classes()).toContain('bg-redCust-110')
  })

  it('applies correct classes for warning type', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { type: 'warning' }
    })
    expect(wrapper.classes()).toContain('bg-warning-350')
  })

  it('emits onHandleViewDetails when button clicked', async () => {
    const wrapper = mount(VueNiceAlert, {
      props: { title: 'Test' }
    })
    const button = wrapper.find('button')
    await button.trigger('click')
    expect(wrapper.emitted('onHandleViewDetails')).toBeTruthy()
  })

  it('renders expanded when isExpanded is true', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { 
        title: 'Test',
        isExpanded: true 
      }
    })
    const dismissButton = wrapper.find('button')
    expect(dismissButton.exists()).toBe(true)
  })

  it('renders link when link prop is provided', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { 
        title: 'Test',
        link: 'https://example.com'
      }
    })
    const link = wrapper.find('a')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('https://example.com')
  })

  it('renders custom button title', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { 
        title: 'Test',
        btnTitle: 'Custom Button'
      }
    })
    expect(wrapper.text()).toContain('Custom Button')
  })

  it('renders without button when isButton is false', () => {
    const wrapper = mount(VueNiceAlert, {
      props: { 
        title: 'Test',
        isButton: false
      }
    })
    const button = wrapper.find('button')
    expect(button.exists()).toBe(false)
  })
})