import React from 'react'

class ErrorBoundary extends React.Component {
    constructor(props){
        super(props);

        this.state = {hasError:false};
    }


    static getDerivedStateFromError(error){
        return {hasError:true}
    }

    componentDidCatch(err, info){
        console.log("Error from Error Boundary", err, info);
    }

    render(){
        if(this.state.hasError){
            return <h3 style={{color:'red'}}>We are facing an issue, Our team is looking into it. Please be patience... :)</h3>
        }else{
            return this.props.children
        }
    }



} 

export default ErrorBoundary