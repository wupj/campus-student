import React, { useState } from 'react'
import { View } from '@tarojs/components'
import { SearchBar, Swiper, SwiperItem, Grid, GridItem, Tabs } from '@nutui/nutui-react-taro'

import './index.scss'

function Home() {
  const [tab, setTab] = useState('0')

  return (
    <>
      <SearchBar placeholder="全新版大学英语" />
      <View className="swiper-wrapper">
        <Swiper
          height={160}
          paginationColor="#fa2c19"
          paginationBgColor="#426ddd"
          autoPlay={0}
          initPage={0}
          paginationVisible
          isCenter
        >
          <SwiperItem>
            <img src="https://storage.360buyimg.com/jdc-article/NutUItaro34.jpg" alt="" />
          </SwiperItem>
          <SwiperItem>
            <img src="https://storage.360buyimg.com/jdc-article/NutUItaro2.jpg" alt="" />
          </SwiperItem>
          <SwiperItem>
            <img src="https://storage.360buyimg.com/jdc-article/welcomenutui.jpg" alt="" />
          </SwiperItem>
          <SwiperItem>
            <img src="https://storage.360buyimg.com/jdc-article/fristfabu.jpg" alt="" />
          </SwiperItem>
        </Swiper>
      </View>
      <Grid className="grid-wrapper">
        <GridItem icon="dongdong" text="投取物品" />
        <GridItem icon="dongdong" text="上门回收" />
        <GridItem icon="dongdong" text="闲置求购" />
        <GridItem icon="dongdong" text="交易指南" />
      </Grid>
      <Tabs
        value={tab}
        onChange={({ paneKey }) => {
          setTab(paneKey)
        }}
      >
        <Tabs.TabPane title="电子产品"> 电子产品 </Tabs.TabPane>
        <Tabs.TabPane title="书籍"> 书籍 </Tabs.TabPane>
        <Tabs.TabPane title="服饰"> 服饰 </Tabs.TabPane>
        <Tabs.TabPane title="家具"> 家具 </Tabs.TabPane>
        <Tabs.TabPane title="美妆"> 美妆 </Tabs.TabPane>
        <Tabs.TabPane title="玩具"> 玩具 </Tabs.TabPane>
      </Tabs>
    </>
  )
}

export default Home
