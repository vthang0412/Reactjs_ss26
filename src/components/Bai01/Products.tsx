import { Link, Route, Routes } from 'react-router-dom'
import ProductDetail from './ProductDetail'

export default function Products() {
    return (
        <div>
            <nav>
                <Link to="/product/12">Product</Link>
            </nav>
            <Routes>
                <Route path='/product/:id' element={<ProductDetail/>}/>
            </Routes>
        </div>
    )
}
