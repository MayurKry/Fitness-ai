import { Route } from 'react-router-dom'
import Layout from '@/Layout'
import Setting from '@/pages/Setting/Setting'
import UserHome from '@/pages/User/UserHome'
import UserSetting from '@/pages/User/UserSetting'
import CalorieTracker from '@/pages/User/CalorieTracker'
import ActivityLogs from '@/pages/User/ActivityLogs'

const UserRoutes = () => (
    <Route element={<Layout />}>
        <Route path='/userDashboard' element={<UserHome />} />
        <Route path='/calorie-tracker' element={<CalorieTracker />} />
        <Route path='/activity-logs' element={<ActivityLogs />} />
        <Route path='/setting' element={<Setting />} />
        <Route path='/userSetting' element={<UserSetting />} />
    </Route>
)

export default UserRoutes