import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function CartesB() {
  return (
    <Card style={{ width: '18rem' }}>
        <div style={{display :'flex', justifyContent :'space-around'}}>
   <Card.Img  style={{width:'50px'}} variant="top" src="https://tse4.mm.bing.net/th/id/OIP.u9Nj9X42iaG93qKEuMqRdgHaOz?rs=1&pid=ImgDetMain&o=7&rm=3" />
        </div>
   
      <Card.Body>
        <Card.Title>lapin</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="outline-primary">Acheter</Button>
      </Card.Body>
    </Card>
  );
}

export default CartesB;