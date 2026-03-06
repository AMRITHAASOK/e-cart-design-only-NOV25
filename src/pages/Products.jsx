import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Products() {

    const baseUrl = 'https://dummyjson.com/products'

    const [products,setProducts] = useState([])
 
    const fetchProducts=async()=>{
        try{
                const response = await fetch(baseUrl)
                console.log(response);
                const data = await response.json()
                console.log(data.products);
                setProducts(data.products)
        }
        catch(err){
            console.log(err);
            
        }
    }

    useEffect(()=>{
        fetchProducts()
    },[])

    return (
        <div>
            <Row className='p-5 mx-4' style={{ marginTop: '150px' }}>
               {
                products.length>0?
                products.map((item)=>(
                     <Col className='m-5'>
                    <Link to={`/view-product/${item.id}`}>
                        <div className="card">
                            <img src={item.thumbnail} alt="" />
                            <p className="heading">
                                {item.title}
                            </p>
                            <p>
                              $ {item.price}
                            </p>
                        </div>
                    </Link>
                </Col>
                ))
                :"Empty Array"
               }
            </Row>

        </div>
    )
}

export default Products
