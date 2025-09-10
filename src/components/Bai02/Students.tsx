import { Link, Route, Routes } from 'react-router-dom'
import Student from './Student'

export default function Students() {
  return (
    <div>
         <nav>
        <Link to="/student/nam">Tên sinh viên</Link>
      </nav>

      <Routes>
        <Route path="/student/:name" element={<Student />} />
      </Routes>
    </div>
  )
}
