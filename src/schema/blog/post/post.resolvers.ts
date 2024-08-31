import {
  Arg,
  Args,
  Authorized,
  FieldResolver,
  Int,
  Mutation,
  Query,
  Resolver,
  Root,
} from "type-graphql";
import { CreatePostInput, GetAllPostsArgs, Post } from "./post.types";
import { ROLES } from "../../../constants";
import { Inject, Service } from "typedi";
import { PostService } from "../../../services/blog/post.service";
import APIError from "../../../errors/APIError";

@Service()
@Resolver(Post)
export class PostResolver {
  constructor(@Inject() private readonly postService: PostService) {}

  @Query(() => [Post])
  public async posts(@Args() args: GetAllPostsArgs) {
    return await this.postService.getAll(args);
  }

  @Query(() => Post)
  public async post(@Arg("id", () => Int) id: number) {
    const post = await this.postService.getById(id);

    if (post === null) {
      throw APIError.NotFound(`Post with id ${id} was not found`);
    }

    return post;
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Int)
  public async createPost(@Arg("input") input: CreatePostInput) {
    const { id } = await this.postService.create(input);
    return id;
  }

  @FieldResolver(() => Int)
  public isLiked(@Root() post: Post) {
    return post.likes.some((like) => like.userId === post.author.id);
  }

  @FieldResolver(() => Int)
  public estimatedReadTime(@Root() post: Post) {
    return this.postService.calculateEstimatedReadTime(post.wordsCount);
  }

  @FieldResolver(() => Int)
  public commentsCount(@Root() post: Post) {
    return post.comments.length;
  }

  @FieldResolver(() => Int)
  public likesCount(@Root() post: Post) {
    return post.likes.length;
  }
}
