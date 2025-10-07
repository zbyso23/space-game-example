import { Location } from '@/app/types';
import { makeAutoObservable, computed, observable, action } from 'mobx';

export class AppStore {
  @observable location: Location = 'earth';

  constructor() {
    makeAutoObservable(this, {
      formated: computed
    });
  }

  @action
  travel(location: Location) {
    this.location = location;
  }

  @computed
  get formated() {
    return `${this.location[0].toUpperCase()}${this.location.substring(1)}`;
  }
}
