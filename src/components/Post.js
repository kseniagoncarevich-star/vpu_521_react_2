import './Post.css';
import React from 'react';

class Post extends React.Component
{
    render()
    {
        return (
            <fieldset>
                <legend style={{ fontWeight: "bold" }} >
                    { this.props.name}
                </legend>
                <p> {this.props.description}</p>
                <button onClick={() => this.props.removePost(this.props.id)}>Remove</button>
            </fieldset>
        )
    }
}
export default Post;