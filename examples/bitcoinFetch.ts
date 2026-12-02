import { TvStream } from '../';

const bitcoinSymbol = 'BTCUSD';
const tv = new TvStream();

tv.setup().then(() =>
  tv.getTicker(bitcoinSymbol).then(ticker =>
    ticker
      .fetch()
      .then(console.log)
      .then(() => {
        tv.cleanup();
      })
  )
);
