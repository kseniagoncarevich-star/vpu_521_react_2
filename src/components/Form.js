import React from 'react';

class Form extends React.Component
{
    state =
        {
            lastName: "",
            firstName: "",
            email: ""
        }

    update = (event) =>
    {
        this.setState({[event.target.name]: event.target.value})
    }
    render()
    {
        return (
            <>
                <form>
                    <input type="text" name="lastName" value={this.state.lastName} onChange={this.update} />
                    <input type="text" name="firstName" value={this.state.firstName} onChange={this.update} />
                    <input type="text" name="email" value={this.state.email} onChange={this.update} />
                </form>
                <h2>{this.state.lastName} {this.state.firstName} {this.state.email}</h2>
            </>
        )
    }
}
export default Form;
