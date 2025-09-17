import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timestamp } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
    private apiKey = 'a0e1f0c705e6acdf3528c902e08f4306';
    private apiUrl = 'https://api.openweathermap.org/data/2.5/onecall/timemachine';

  constructor(private http: HttpClient) {}

    getForecast(lat: number, lon: number, unit: string): Observable<any> {
      return this.http.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&lang=pt_br&appid=${this.apiKey}`
      );
    }
  getCityByName(name: string, limit: number = 5): Observable<any> {
  return this.http.get(`https://api.openweathermap.org/geo/1.0/direct?q=${name}&limit=${limit}&appid=${this.apiKey}`);
  }

}