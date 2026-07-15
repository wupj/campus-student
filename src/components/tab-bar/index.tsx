import React, { useState, useEffect } from 'react'
import { View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { Home, Gift, Message, User, Plus } from '@nutui/icons-react-taro'

import './index.scss'

export default function CustomTabBar() {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [list] = useState([
    {
      pagePath: '/pages/home/index',
      text: '首页',
    },
    {
      pagePath: '/pages/treasury/index',
      text: '宝库',
    },
    {
      pagePath: '/pages/release/index',
      text: '发布',
    },
    {
      pagePath: '/pages/message/index',
      text: '消息',
    },
    {
      pagePath: '/pages/my/index',
      text: '我的',
    },
  ])

  useEffect(() => {
    const getCurrentPage = () => {
      const { path } = router
      const currentIndex = list.findIndex(item => item.pagePath === path)
      if (currentIndex !== -1) {
        setCurrent(currentIndex)
      }
    }

    getCurrentPage()
  }, [])

  const handleClick = (index: number) => {
    setCurrent(index)
    Taro.switchTab({
      url: list[index].pagePath,
    })
  }

  return (
    <View className="custom-tab-bar">
      <View className="custom-tab-bar-content">
        {list.map((item, index) => (
          <View
            key={index}
            className={`custom-tab-bar-item ${index === current ? 'active' : ''}`}
            onClick={() => handleClick(index)}
          >
            <View className="icon">
              {index === 0 && <Home size={22} />}
              {index === 1 && <Gift size={22} />}
              {index === 2 && <Plus size={22} />}
              {index === 3 && <Message size={22} />}
              {index === 4 && <User size={22} />}
            </View>
            <View className="text">{item.text}</View>
          </View>
        ))}
      </View>
    </View>
  )
}
