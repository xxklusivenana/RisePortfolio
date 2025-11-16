import { Container, Row, Col, Stack, Image, Nav, NavLink } from "react-bootstrap"
import './Footer.css'

function Footer()
{
    return(
        <footer>
            <Container fluid>
                <Row className = "footer">
                    <Col>
                        Column 1
                    </Col>
                    <Col>
                        Column 2
                    </Col>
                    <Col>
                        Column 3
                    </Col>
                    <Col>
                        Column 4
                    </Col>
                </Row>
            </Container>
        </footer>
    )
}

export default Footer;