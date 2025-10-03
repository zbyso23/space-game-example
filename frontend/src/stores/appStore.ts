import { makeAutoObservable, computed, observable, action } from 'mobx';

export class AppStore {
  @observable count = 0;

  constructor() {
    makeAutoObservable(this, {
      double: computed,
    });
  }

  @action
  increment() {
    this.count++;
  }

  @computed
  get double() {
    return this.count * 2;
  }
}
