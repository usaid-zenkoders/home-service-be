import { SelectQueryBuilder } from "typeorm";

interface ParamTypes {
  query: SelectQueryBuilder<any>;
  skip: number;
  take: number;
}

export const applyPagination = ({ skip, take, query }: ParamTypes) => {
  query.offset(skip).limit(take);
};
