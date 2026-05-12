import React from 'react';
import axios from 'axios';

import './App.css';
import backgroundImage from './images/pink-sunset-road-f0z3nh49aaywp012.jpg';

class App extends React.Component{
    state= { advice:''};

    componentDidMount(){
        this.fetchAdvice();
    }

    fetchAdvice = () => {
        axios.get('https://api.adviceslip.com/advice')
        .then((response) => {
            const { advice } = response.data.slip;

            this.setState({advice:advice});
    
        })
         .catch((error) => {
            console.log(error);

         });

}

    render() {
        const {advice} = this.state;
        const appStyle = {
            backgroundImage: `url(${backgroundImage})`,
        };

        return (
            <div className="app" style={appStyle}>
                <div className="card">
                    <h1 className="heading">{advice}</h1>
                    <button className="button" onClick={this.fetchAdvice}>
                        <span>GIVE ME ADVICE!</span>
                    </button>

                </div>
            </div>
        );
    }
}

export default App;