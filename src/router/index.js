import Home from '../pages/Home.vue'
import ChatAgent from '../pages/ChatAgent.vue'
import XhsHotel from '../pages/XhsHotel.vue'
import XhsTravel from '../pages/XhsTravel.vue'
import VideoScript from '../pages/VideoScript.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/chat-agent', name: 'AI超级智能体', component: ChatAgent },
  { path: '/xhs-hotel', name: 'AI小红书酒店推文', component: XhsHotel },
  { path: '/xhs-travel', name: 'AI小红书旅游推文', component: XhsTravel },
  { path: '/video-script', name: 'AI短视频脚本', component: VideoScript },
]

export default routes 