import React from 'react'
import { Col ,Row} from 'react-bootstrap'

function Footer() {
  return (
    <>
    <div className="bg text-light text-center m-5 p-5">
        <Row>
                <h6 className='my-4'>ShopNShop</h6>
            <Col>
                <ul style={{listStyle:'none'}}>
                    <li><b>Product Categories</b></li>
                    <li>Dress</li>
                    <li>Bags</li>
                    <li>Toys</li>
                </ul>
            </Col>
            <Col> 
            <ul style={{listStyle:'none'}}>
                    <li><b>Site Info</b></li>
                    <li>Dress</li>
                    <li>Bags</li>
                    <li>Toys</li>
                </ul>
            </Col>
            <Col>
                <ul style={{listStyle:'none'}}>
                    <li><b>Policies</b></li>
                    <li>Dress</li>
                    <li>Bags</li>
                    <li>Toys</li>
                </ul>
            </Col>
            <p>All Rights Reserved Under @ShopNShop</p>
        </Row>
    </div>

    </>
  )
}

export default Footer
