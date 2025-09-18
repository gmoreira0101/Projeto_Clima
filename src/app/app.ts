
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from './weather.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  cloudFilter: string = '';
  tempFilter: number | null = null;

  get cloudOptions(): string[] {
    if (!this.forecast || this.forecast.length === 0) return [];
    const options = Array.from(new Set(this.forecast.map((item: any) => item.weather[0].description)));
    return options;
  }

  private hasValidTemp(item: any): item is { main: { temp: number } } {
    return item && item.main && typeof item.main.temp === 'number';
  }

  get filteredForecast() {
    let filtered = this.forecast;
    if (this.cloudFilter) {
      filtered = filtered.filter((item: any) => item.weather[0].description === this.cloudFilter);
    }
    if (this.tempFilter !== null && this.tempFilter !== undefined) {
      filtered = filtered.filter((item: any) => {
        if (this.hasValidTemp(item)) {
          const temp = item.main.temp;
          return temp >= this.tempFilter!;
        }
        return false;
      });
    }
    return filtered;
  }
  darkMode: boolean = false;
  foundCities: any[] = [];
  selectedCity: string = 'São Paulo';
  searchCity: string = '';
  selectedDate: string = '';
  selectedLat: number = 0;
  selectedLon: number = 0;
  unit: string = 'metric';
  weatherHistory: any[] = [];
  city: string = '';
  cityData: any = null;
  forecast: any[] = [];

  constructor(private weatherService: WeatherService) {}

  onDarkModeToggle() {
    const body = document.body;
    if (this.darkMode) {
      body.classList.add('dark-mode');
    } else {
      body.classList.remove('dark-mode');
    }
  }
  onUnitChange() {
    if (this.cityData) {
      this.getForecastList();
    }
  }

  onCityChange() {
    console.log('Cidade alterada:', this.selectedCity);
  }

  searchWeather() {
    this.weatherService.getCityByName(this.searchCity)
      .subscribe((data: any[]) => {
        this.foundCities = data;
        if (data.length > 0) {
          const city = data[0];
          this.selectedCity = city.name;
          this.selectedLat = city.lat;
          this.selectedLon = city.lon;
          this.cityData = city;
          console.log('Cidade encontrada:', city);
          this.getForecastList();
        } else {
          this.cityData = null;
          this.forecast = [];
          console.log('Cidade não encontrada');
        }
      });

  }

  getForecastList()  {
  if (!this.selectedLat || !this.selectedLon) return;

  this.weatherService.getForecast(this.selectedLat, this.selectedLon, this.unit)
    .subscribe((data: any) => {
      this.forecast = data.list.filter((item: any) => item.dt_txt.includes('12:00:00'));
      console.log('Previsão 5 dias (12h):', this.forecast);
    });
}




  onCityDropdownChange() {
    const city = this.foundCities.find(c => c.name === this.selectedCity);
    if (city) {
      this.selectedLat = city.lat;
      this.selectedLon = city.lon;
      console.log('Coordenadas atualizadas:', city);
    }
  }
}
