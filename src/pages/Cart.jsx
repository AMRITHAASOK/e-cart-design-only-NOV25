import React, { useEffect, useState } from 'react'
import { Button, Col, Row } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import { MdDelete } from "react-icons/md";
import { Link } from 'react-router-dom';

function Cart() {


    
    

  return (
    <div>
            {/* cart with product  */}
            <Row className='p-5' style={{marginTop:"150px"}}>
                <Col>
                <h3>Your cart List</h3>
                     <Table striped bordered hover className='shadow'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Product Name</th>
          <th>Image</th>
          <th>Quantity</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        
            <tr>
          <td>id</td>
          <td>title</td>
          <td><img src="thumbnail" height={'100px'} width={'100px'} alt="" /></td>
          <td >
            <div className='flex'>
                <Button >-</Button>
          <input type="text"  readOnly  style={{width:'30px'}} className=''/>
          <Button  >+</Button>
            </div>
          </td>
           <td>$4546</td>
          <td>
           <MdDelete className='fs-2 text-danger'  />
          </td>
        </tr>
         
        
       
        
      </tbody>
    </Table> 
                </Col>
                <Col>
                    <div className='shadow p-5 text-center h-full'>
                        <h3>Cart Summary</h3>
                        <h1>Total : 2343</h1>
                        <Button>Buy Now</Button>
                    </div>
                </Col>
            </Row>
            {/* cart without product */}
            <Row>
                <Col>
                <img src="https://img.freepik.com/premium-psd/empty-cart-shopping-commerce-3d-illustration_66255-2017.jpg" alt="" />
                </Col>
                <Col  className=' p-5 text-center mt-5 '>
                    <h1>Cart Was Empty</h1>
                        <h3>Need more products</h3>
                        <Link to={'/products'}>
                        <Button>Explore Our Products</Button>
                        </Link>
                </Col>
            </Row>
    </div>
  )
}

export default Cart
