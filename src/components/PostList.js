import React from 'react';
import Post from './Post'

class PostList extends React.Component
{
    render()
    {
        return (
            <div>
                {
                    this.props.programs.map
                        (
                            program =>
                            {
                                return <Post name = {program.name}
                                      description = {program.description}
                                      id          = {program.id}
                                      removePost  = {this.props.removePost}
                                />
                            }
                        )
                }
            </div>
        )
    }
}
export default PostList;
