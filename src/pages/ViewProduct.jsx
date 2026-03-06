import React, { useEffect, useState } from 'react'
import { Button, Col, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom'

function ViewProduct() {

    const params = useParams()
    console.log(params); // {id: '5'}
    const {id}= useParams()
    console.log(id); // 5
    
    //API Fetching 
    const  baseUrl = `https://dummyjson.com/products/${id}`

    const [product,setProduct] = useState({})

    const displayProduct=async()=>{
            const response = await fetch(baseUrl)
            console.log(response);
            const data =await response.json()
            console.log(data);
            setProduct(data)
    }
    useEffect(()=>{
        displayProduct()
    },[])

    return (
        <div>
            <Row className='m-5 p-5'>
                <Col>
                    <img src={product.thumbnail} alt="" width={'100%'} />
                </Col>
                <Col className='p-5 mt-5'>
                    <h2>{product.title}</h2>
                    <h1>Price : {product.price}</h1>
                    <h4>Decsciption :{product.description}</h4>
                    <Row className='mt-4'>
                        <Col><Button variant='dark'>Wishlist</Button> </Col>
                        <Col> <Button variant='dark'>Cart </Button></Col>
                    </Row>
                </Col>
            </Row>

        </div>
    )
}

export default ViewProduct
