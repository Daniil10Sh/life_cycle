import React, { Component } from 'react';
import './Modal.css';

class Modal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: false
    };
  }

  componentDidMount() {
    document.addEventListener('keydown', this.handleKeyDown);
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleKeyDown);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.isOpen !== this.state.isOpen) {
      if (this.state.isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    }
  }

  handleKeyDown = (e) => {
    if (e.key === 'Escape' && this.state.isOpen) {
      this.closeModal();
    }
  };

  openModal = () => {
    this.setState({ isOpen: true });
  };

  closeModal = () => {
    this.setState({ isOpen: false });
    if (this.props.onClose) {
      this.props.onClose();
    }
  };

  render() {
    const { children } = this.props;
    const { isOpen } = this.state;

    return (
      <>
        <button className="open-modal-btn" onClick={this.openModal}>
          Open Modal
        </button>
        <div className={`modal-wrapper ${isOpen ? 'show' : ''}`} onClick={this.closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={this.closeModal}>
              &times;
            </button>
            {children}
          </div>
        </div>
      </>
    );
  }
}

export default Modal;