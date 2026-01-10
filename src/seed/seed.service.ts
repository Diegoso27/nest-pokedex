import { Inject, Injectable } from '@nestjs/common';
import { PokeResponse } from './interfaces/poke-response';
import { PokemonService } from 'src/pokemon/pokemon.service';
import { CreatePokemonDto } from 'src/pokemon/dto/create-pokemon.dto';
import { AxiosAdapter } from 'src/common/adapters/axios.adapter';


@Injectable()
export class SeedService {


  constructor(

    private readonly http: AxiosAdapter,

    @Inject()
    private readonly pokemonService: PokemonService

  ) { }


  async executeSeed() {

    await this.pokemonService.removeAllPokemons();

    const data = await this.http.get<PokeResponse>('http://pokeapi.co/api/v2/pokemon?limit=650');

    const pokemons: CreatePokemonDto[] = [];

    data.results.forEach(async ({ name, url }) => {

      const segments = url.split('/');
      const no: number = +segments[segments.length - 2]
      const pokemon: CreatePokemonDto = { name, no }
      pokemons.push(pokemon);
    });

    await this.pokemonService.insertMany(pokemons);


    return 'Seed Execute'
  }


}
