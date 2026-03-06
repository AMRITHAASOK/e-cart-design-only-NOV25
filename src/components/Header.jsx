import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
function Header() {
  return (
    <div>
      <Navbar expand="lg" fixed="top" className="bg rounded-pill m-5 px-4 shadow">
      <Container fluid>
        <Navbar.Brand href="/" className='text-light'>ShopNShop</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="mx-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="/" className='text-light'>Home</Nav.Link>
            <Nav.Link href="/products" className='text-light'>Products</Nav.Link>
           
           
           
          </Nav>
          {/* <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form> */}
           <Nav>
            <Nav.Link className='text-light' href="/wishlist">
              Wishlist
            </Nav.Link>
             <Nav.Link href="/wishlist" className='text-light'>
              Cart
            </Nav.Link>
           </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header
