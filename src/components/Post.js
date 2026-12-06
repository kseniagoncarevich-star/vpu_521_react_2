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
                <p> { this.props.description}</p>
            </fieldset>
        )
    }
}
export default Post;