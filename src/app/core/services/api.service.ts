import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private http = inject(HttpClient)
    private Url = environment.baseUrl

    get<T>(path: string, params?: Record<string, string|number>): Observable<T>{
        return this.http.get<T>(`${this.Url}/${path}`, {params})
    }
}