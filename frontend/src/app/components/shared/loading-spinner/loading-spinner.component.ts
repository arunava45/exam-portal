import { Component } from '@angular/core';

@Component({
    selector: 'app-loading-spinner',
    template: `
    <div class="loading-overlay">
      <div class="spinner">
        <div class="spinner-ring"></div>
        <div class="spinner-ring"></div>
        <div class="spinner-ring"></div>
      </div>
    </div>
  `,
    styles: [`
    .loading-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 23, 42, 0.8);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    }
    
    .spinner {
      position: relative;
      width: 60px;
      height: 60px;
    }
    
    .spinner-ring {
      position: absolute;
      width: 100%;
      height: 100%;
      border: 3px solid transparent;
      border-top-color: #6366f1;
      border-radius: 50%;
      animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    }
    
    .spinner-ring:nth-child(1) {
      animation-delay: -0.45s;
    }
    
    .spinner-ring:nth-child(2) {
      animation-delay: -0.3s;
      width: 80%;
      height: 80%;
      top: 10%;
      left: 10%;
      border-top-color: #818cf8;
    }
    
    .spinner-ring:nth-child(3) {
      animation-delay: -0.15s;
      width: 60%;
      height: 60%;
      top: 20%;
      left: 20%;
      border-top-color: #a5b4fc;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `]
})
export class LoadingSpinnerComponent { }
