import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Wishlist() {


  return (
    <div>
    {/* Wishlist with product */}
    <Row className='p-5' style={{marginTop:"150px",marginLeft:'100px'}}>
        
        
                 <Col>
        <Card style={{ width: '18rem' }} className='shadow'>
      <Card.Img variant="top" src="" width={'200px'} height={'300px'} />
      <Card.Body>
        <Card.Title>title</Card.Title>
       
        <div className='flex '>
            <Button  variant="success" className='me-5'>Add To Cart</Button>
        <Button   variant="danger">Remove</Button>
        </div>
      </Card.Body>
    </Card>
        </Col>
           
       
    </Row>
    {/* Wishlist without product */}
    <Row>
        <img src="https://i.pinimg.com/originals/ae/8a/c2/ae8ac2fa217d23aadcc913989fcc34a2.png" width={'100%'} height={'600px'} alt="" />
    </Row>
    </div>
  )
}

export default Wishlist
