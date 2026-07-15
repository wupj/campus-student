import React, { useEffect, useMemo } from 'react'
import { ConfigProvider } from '@nutui/nutui-react-taro'
import { View } from '@tarojs/components'
import { useDidShow, useDidHide } from '@tarojs/taro'
import enUS from '@nutui/nutui-react-taro/dist/locales/en-US'
import zhCN from '@nutui/nutui-react-taro/dist/locales/zh-CN'

import Tabbar from '@/components/tab-bar'
import useLocale from '@/hooks/useLocale'

// 全局样式
import './app.scss'

function App(props) {
  const { locale } = useLocale()

  const lang = useMemo(() => {
    return locale === 'zhCN' ? zhCN : enUS
  }, [locale])

  // 可以使用所有的 React Hooks
  useEffect(() => {})

  // 对应 onShow
  useDidShow(() => {})

  // 对应 onHide
  useDidHide(() => {})

  return (
    <ConfigProvider locale={lang}>
      <View className="app-container">{props.children}</View>
      <Tabbar />
    </ConfigProvider>
  )
}

export default App
