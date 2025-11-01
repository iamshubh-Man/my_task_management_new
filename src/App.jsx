import './App.css'
import Profile from './Profile'

function App() {

  return (
    <div>
      <Profile name="Rahul Sharma" gender = "male" age={22} image="https://i.pinimg.com/236x/a5/35/58/a535588c51343bd20f0e75c4dea6ea48.jpg" />
      <Profile name="Priya Singh" gender = "female" age={24} image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS16bg2UjOL-ws7_tgkldIl1-UOa1BgVhiSvg&s" />
    </div>
  )
}

export default App
