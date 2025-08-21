import React, { Component } from 'react'

interface Info {
   id: number;
   name: string;
    address: string;
    dob: string;
}

interface State{
    info: Info;
}

export default class Exercises01 extends Component<{},State> {

    constructor(props : {}) {
        super(props);
        this.state = {
          info :{
            id: 1,
            name: 'Nguyen Van A',
            address: '123 Main St, Hanoi',
            dob: '1990-01-01'
          }
        };
    }

  render() {

    return (
      <div>
        <h1>Thông tin cá nhân</h1>
        <p>ID: {this.state.info.id}</p>
        <p>Tên: {this.state.info.name}</p>
        <p>Địa chỉ: {this.state.info.address}</p>
        <p>Ngày sinh: {this.state.info.dob}</p>
      </div>
    )
  }
}
